import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bm50d4suk.css';
import '../../css/p/p0wnzob7s.css';
import '../../css/x/xcoxr1bib.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bm50d4suk"/><path class="p0wnzob7s"/><path class="xcoxr1bib"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-top-twotone"} {...others} />);
}

export default Component;
