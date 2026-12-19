import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/b/bvi3uew0w.css';
import '../../css/n/nv1u3oyjh.css';
import '../../css/q/qvyeof91g.css';
import '../../css/b/b1ea-uaxe.css';

const viewBox = {"width":24,"height":24};
const content = `<g clip-rule="evenodd" class="n1lsf0bnc"><path class="bvi3uew0w"/><path class="nv1u3oyjh"/><path class="qvyeof91g"/><path class="b1ea-uaxe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:windows-bulk"} {...others} />);
}

export default Component;
