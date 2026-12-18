import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k1qnhabst.css';
import '../../css/x/x4smfdocb.css';
import '../../css/p/p8m9cta7u.css';
import '../../css/y/ylgjy-mtb.css';
import '../../css/p/pxm31nsma.css';
import '../../css/a/a32ja-bzo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k1qnhabst"/><path class="x4smfdocb"/><path class="p8m9cta7u"/><path class="ylgjy-mtb"/><path class="pxm31nsma"/><path class="a32ja-bzo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:data-2"} {...others} />);
}

export default Component;
