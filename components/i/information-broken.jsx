import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/or7u8s1fm.css';
import '../../css/z/zobcg4b9d.css';
import '../../css/k/k5onilbum.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="or7u8s1fm"/><path class="zobcg4b9d"/><path class="k5onilbum"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:information-broken"} {...others} />);
}

export default Component;
