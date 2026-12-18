import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lqlx9abjh.css';
import '../../css/r/rszj7dbfm.css';
import '../../css/k/kji2bhbmy.css';
import '../../css/y/ya9quxlal.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="lqlx9abjh"/><circle class="rszj7dbfm"/><circle class="kji2bhbmy"/><path class="ya9quxlal"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:power-supply"} {...others} />);
}

export default Component;
