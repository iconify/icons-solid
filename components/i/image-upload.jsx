import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z0fq00r2i.css';
import '../../css/i/i2z-kkbdz.css';
import '../../css/g/gv92_2bvl.css';
import '../../css/w/wp320gbyb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z0fq00r2i"/><path class="i2z-kkbdz"/><path class="gv92_2bvl"/><path class="wp320gbyb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:image-upload"} {...others} />);
}

export default Component;
