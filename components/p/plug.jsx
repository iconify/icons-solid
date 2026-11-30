import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/y/yasgt_box.css';
import '../../css/t/t_ridacar.css';
import '../../css/x/xma6fgbup.css';
import '../../css/v/v5w9ihprx.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGnYaqUxrZ" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="yasgt_box"/></mask></defs><g mask="url(#SVGnYaqUxrZ)" transform="translate(-.664 -.664)scale(1.083)"><path class="t_ridacar"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="xma6fgbup"/><path transform="translate(-.664 -.664)scale(1.083)" class="v5w9ihprx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:plug"} {...others} />);
}

export default Component;
