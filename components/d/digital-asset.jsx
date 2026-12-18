import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b-n8jybyg.css';
import '../../css/h/h1vqvkbur.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b-n8jybyg"/><path class="h1vqvkbur"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:digital-asset"} {...others} />);
}

export default Component;
