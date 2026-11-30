import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/t/tqdhktxaz.css';
import '../../css/o/oybcxwbem.css';
import '../../css/p/p29tzpb1j.css';
import '../../css/q/q925bxbnq.css';
import '../../css/x/xygclzbmv.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGhs43sbPJ" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="tqdhktxaz"/></mask></defs><g mask="url(#SVGhs43sbPJ)" transform="translate(-.664 -.664)scale(1.083)"><path class="oybcxwbem"/></g><g mask="url(#SVGhs43sbPJ)" transform="translate(-.664 -.664)scale(1.083)"><path class="p29tzpb1j"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="q925bxbnq"/><path transform="translate(-.664 -.664)scale(1.083)" class="xygclzbmv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:cable-car"} {...others} />);
}

export default Component;
