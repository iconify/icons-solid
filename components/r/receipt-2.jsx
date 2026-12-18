import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/l/lw2r7xl0l.css';
import '../../css/e/ecvn4zb1u.css';
import '../../css/f/fkj0lnppd.css';
import '../../css/r/r8wu8jb6d.css';
import '../../css/u/u-486rk2w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="lw2r7xl0l"/><path class="ecvn4zb1u"/><path class="fkj0lnppd"/><path class="r8wu8jb6d"/><path class="u-486rk2w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:receipt-2"} {...others} />);
}

export default Component;
