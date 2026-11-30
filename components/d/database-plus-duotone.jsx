import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nyifrxboc.css';
import '../../css/a/apiw5qbyf.css';
import '../../css/z/z6lc7cbhb.css';
import '../../css/x/x4-601ztt.css';
import '../../css/a/agx56bc7q.css';
import '../../css/v/vw41y5d8m.css';
import '../../css/i/ijrtv7bgq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nyifrxboc"/><path class="apiw5qbyf"/><path class="z6lc7cbhb"/><path class="x4-601ztt"/><path class="agx56bc7q"/><path class="vw41y5d8m"/><path class="ijrtv7bgq"/><path class="apiw5qbyf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:database-plus-duotone"} {...others} />);
}

export default Component;
