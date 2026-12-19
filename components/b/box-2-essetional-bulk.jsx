import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/akqk03b5d.css';
import '../../css/n/nvxi3vgia.css';
import '../../css/f/fxze-rb1a.css';
import '../../css/r/rzlz5sbjy.css';
import '../../css/u/u5rwqeb-t.css';
import '../../css/a/avy9macla.css';
import '../../css/k/k5-0yubtr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="akqk03b5d"/><path class="nvxi3vgia"/><path class="fxze-rb1a"/><path class="rzlz5sbjy"/><path class="u5rwqeb-t"/><path class="avy9macla"/><path class="k5-0yubtr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-2-essetional-bulk"} {...others} />);
}

export default Component;
