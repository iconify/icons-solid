import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/o/od989bb4q.css';
import '../../css/k/k0su6ebjj.css';
import '../../css/k/k4zzse9qp.css';
import '../../css/l/lx91-tiqj.css';
import '../../css/o/o-gcfdb3x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="od989bb4q"/><path class="k0su6ebjj"/><path class="k4zzse9qp"/><path class="lx91-tiqj"/><path class="o-gcfdb3x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:palette"} {...others} />);
}

export default Component;
