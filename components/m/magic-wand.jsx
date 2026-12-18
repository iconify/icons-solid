import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/x/xb0cavbvh.css';
import '../../css/v/v1qz4mb6u.css';
import '../../css/a/aqt7tibik.css';
import '../../css/m/mv-tm84ck.css';
import '../../css/t/tdk7msbjp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="xb0cavbvh"/><path class="v1qz4mb6u"/><path class="aqt7tibik"/><path class="mv-tm84ck"/><path class="tdk7msbjp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:magic-wand"} {...others} />);
}

export default Component;
