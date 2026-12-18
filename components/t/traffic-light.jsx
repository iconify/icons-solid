import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vbxk5xbzm.css';
import '../../css/u/uaeqerwdh.css';
import '../../css/d/det241qwk.css';
import '../../css/f/fd7g6ab9a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="vbxk5xbzm"/><path class="uaeqerwdh"/><path class="det241qwk"/><path class="fd7g6ab9a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:traffic-light"} {...others} />);
}

export default Component;
