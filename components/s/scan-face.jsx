import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/e0oknbbvn.css';
import '../../css/z/z673ms06w.css';
import '../../css/j/juqqhpbfw.css';
import '../../css/i/ipow4obrp.css';
import '../../css/a/a7imy4bwe.css';
import '../../css/f/f2ivrcb8k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="e0oknbbvn"/><path class="z673ms06w"/><path class="juqqhpbfw"/><path class="ipow4obrp"/><path class="a7imy4bwe"/><path class="f2ivrcb8k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:scan-face"} {...others} />);
}

export default Component;
