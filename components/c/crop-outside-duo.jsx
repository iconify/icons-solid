import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r22w3hvjw.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/psxyxdb3a.css';
import '../../css/h/hyfp0p3mr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="r22w3hvjw secondary"/><g class="dt0cm9dhy primary"><path class="psxyxdb3a"/><path class="hyfp0p3mr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:crop-outside-duo"} {...others} />);
}

export default Component;
