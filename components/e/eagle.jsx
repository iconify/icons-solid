import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pxquyyh7a.css';
import '../../css/x/xfkax_bmt.css';
import '../../css/a/as_v4u2fs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pxquyyh7a"/><circle class="xfkax_bmt"/><path class="as_v4u2fs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:eagle"} {...others} />);
}

export default Component;
