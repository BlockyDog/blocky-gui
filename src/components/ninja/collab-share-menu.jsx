import PropTypes from 'prop-types';
import React from 'react';
import {connect} from 'react-redux';

import {setProjectTeam} from '../../reducers/ninja-session';

/**
 * Wraps the Share button and loads the collaborator list on mount so the
 * owner auto-joins the live room when collaborators are present.
 */
class CollabShareMenu extends React.Component {
    componentDidMount () {
        this.load();
    }

    componentDidUpdate (prevProps) {
        if (prevProps.projectId !== this.props.projectId) this.load();
    }

    load () {
        const {projectId, onSetTeam} = this.props;
        fetch(`/api/projects/${projectId}/collaborators`, {credentials: 'same-origin'})
            .then(res => (res.ok ? res.json() : null))
            .then(members => {
                if (members && projectId === this.props.projectId) onSetTeam(members);
            })
            .catch(() => {});
    }

    render () {
        return this.props.children || null;
    }
}

CollabShareMenu.propTypes = {
    children: PropTypes.node,
    className: PropTypes.string,
    buttonClassName: PropTypes.string,
    onSetTeam: PropTypes.func,
    projectId: PropTypes.string
};

const mapStateToProps = state => ({
    projectId: state.scratchGui.projectState.projectId
});

const mapDispatchToProps = dispatch => ({
    onSetTeam: members => dispatch(setProjectTeam(members, false, false))
});

export default connect(mapStateToProps, mapDispatchToProps)(CollabShareMenu);
