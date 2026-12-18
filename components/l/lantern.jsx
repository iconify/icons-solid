import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tp0dtn-el.css';
import '../../css/k/k-6s3obsz.css';
import '../../css/f/f2wru62-s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tp0dtn-el"/><rect class="k-6s3obsz"/><path class="f2wru62-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lantern"} {...others} />);
}

export default Component;
