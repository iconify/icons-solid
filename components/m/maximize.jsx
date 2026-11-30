import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vz90_0bsl.css';
import '../../css/r/r6qtqzbtg.css';
import '../../css/b/bwzuzol_b.css';
import '../../css/r/rkrqg-bpv.css';
import '../../css/x/xruoaywrc.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="vz90_0bsl"/><path transform="translate(-.664 -.664)scale(1.083)" class="r6qtqzbtg"/><path transform="translate(-.664 -.664)scale(1.083)" class="bwzuzol_b"/><path transform="translate(-.664 -.664)scale(1.083)" class="rkrqg-bpv"/><path transform="translate(-.664 -.664)scale(1.083)" class="xruoaywrc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:maximize"} {...others} />);
}

export default Component;
