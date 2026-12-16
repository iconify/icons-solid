import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gx9jmx9cc.css';
import '../../css/y/y4dgmfjgm.css';
import '../../css/e/e-qu1kb5a.css';
import '../../css/v/vmpp_jueu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="gx9jmx9cc"/><path class="wm-a y4dgmfjgm"/><path class="e-qu1kb5a"/><path class="vmpp_jueu wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:leafy-green-duo"} {...others} />);
}

export default Component;
