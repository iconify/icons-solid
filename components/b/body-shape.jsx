import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/teuhwzbbz.css';
import '../../css/w/wj94q6ble.css';
import '../../css/y/y_tq40zug.css';
import '../../css/j/jyqcg84cw.css';
import '../../css/a/a3m7hwbga.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="teuhwzbbz"/><path class="wj94q6ble"/><path class="y_tq40zug"/><path class="jyqcg84cw"/><path class="a3m7hwbga"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:body-shape"} {...others} />);
}

export default Component;
