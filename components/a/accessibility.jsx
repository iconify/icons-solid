import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ciskmib3d.css';
import '../../css/g/gfvz0bb5e.css';
import '../../css/o/oqewvkz4u.css';
import '../../css/s/sxrfn7gpe.css';
import '../../css/t/tvyj1ac9r.css';
import '../../css/i/iu3_fibdz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ciskmib3d"/><path class="gfvz0bb5e"/><path class="oqewvkz4u"/><path class="sxrfn7gpe"/><path class="tvyj1ac9r"/><path class="iu3_fibdz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:accessibility"} {...others} />);
}

export default Component;
