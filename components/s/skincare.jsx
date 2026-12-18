import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p3_s9bbsq.css';
import '../../css/b/b7zcpkbvu.css';
import '../../css/s/s9yqkobhu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="p3_s9bbsq"/><path class="b7zcpkbvu"/><path class="s9yqkobhu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:skincare"} {...others} />);
}

export default Component;
