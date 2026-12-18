import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/md53shndx.css';
import '../../css/o/oku-85buk.css';
import '../../css/s/s9l57730o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="md53shndx"/><rect class="oku-85buk"/><circle class="s9l57730o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:phone-case"} {...others} />);
}

export default Component;
