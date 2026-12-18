import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k26e5j8dd.css';
import '../../css/s/svizcccyj.css';
import '../../css/z/z12g4nj-r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k26e5j8dd"/><path class="svizcccyj"/><path class="z12g4nj-r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:align-right"} {...others} />);
}

export default Component;
