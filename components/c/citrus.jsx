import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xnbmjr31m.css';
import '../../css/u/u167hdbuz.css';
import '../../css/f/fc8iuvbyz.css';
import '../../css/p/puvjwgodk.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="xnbmjr31m"/><path class="u167hdbuz"/><path class="fc8iuvbyz wm-k"/><path class="puvjwgodk wm-a"/><path class="rh9qoibkn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:citrus"} {...others} />);
}

export default Component;
