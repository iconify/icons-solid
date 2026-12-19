import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z9dj5b1vm.css';
import '../../css/m/mtqehtr4w.css';
import '../../css/c/cf-v_gbkz.css';
import '../../css/v/v7xt7db6z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="z9dj5b1vm"/><path class="mtqehtr4w"/><path class="cf-v_gbkz"/><path class="v7xt7db6z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-6-bold"} {...others} />);
}

export default Component;
