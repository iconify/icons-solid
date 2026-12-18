import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z0fq00r2i.css';
import '../../css/i/i2z-kkbdz.css';
import '../../css/e/eestabm6l.css';
import '../../css/v/vx6j2e8qm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z0fq00r2i"/><path class="i2z-kkbdz"/><path class="eestabm6l"/><path class="vx6j2e8qm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:image-download"} {...others} />);
}

export default Component;
