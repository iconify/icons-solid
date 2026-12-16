import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/br_q1mb5n.css';
import '../../css/d/dbkq9nbrm.css';
import '../../css/h/hlv4sl_6g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="br_q1mb5n"/><path class="dbkq9nbrm"/><path class="hlv4sl_6g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:message-square-heart"} {...others} />);
}

export default Component;
