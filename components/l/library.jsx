import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b6p5wc26z.css';
import '../../css/x/x_scr9bfj.css';
import '../../css/n/nmr-0dzyp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b6p5wc26z"/><path class="x_scr9bfj"/><path class="nmr-0dzyp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:library"} {...others} />);
}

export default Component;
