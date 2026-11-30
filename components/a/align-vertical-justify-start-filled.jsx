import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wadcfvb0h.css';
import '../../css/g/g51wfcbvd.css';
import '../../css/r/rfaxk7b7c.css';
import '../../css/t/t16v8pffg.css';
import '../../css/a/a05vi56mf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wadcfvb0h"/><path class="g51wfcbvd"/><path class="rfaxk7b7c"/><path class="t16v8pffg"/><path class="a05vi56mf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:align-vertical-justify-start-filled"} {...others} />);
}

export default Component;
