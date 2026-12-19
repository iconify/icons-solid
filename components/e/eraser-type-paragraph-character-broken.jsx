import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uwx98z57t.css';
import '../../css/a/adbaqub4r.css';
import '../../css/s/s5f855gah.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uwx98z57t"/><path class="adbaqub4r"/><path class="s5f855gah"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:eraser-type-paragraph-character-broken"} {...others} />);
}

export default Component;
