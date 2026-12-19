import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z5gjb4k9v.css';
import '../../css/l/lkp60sbqf.css';
import '../../css/f/fx-w9hbyy.css';
import '../../css/c/ctr2d0bhj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="z5gjb4k9v"/><path class="lkp60sbqf"/><path class="fx-w9hbyy"/><path class="ctr2d0bhj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home-wifi-outline"} {...others} />);
}

export default Component;
