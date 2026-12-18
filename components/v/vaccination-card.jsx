import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rtum2dbvw.css';
import '../../css/g/gozt_nb2c.css';
import '../../css/s/s89ori_fr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="rtum2dbvw"/><path class="gozt_nb2c"/><line x1="14.75" x2="18.75" y1="8.5" y2="8.5"/><line x1="14.75" x2="17.75" y1="11.5" y2="11.5"/><path class="s89ori_fr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:vaccination-card"} {...others} />);
}

export default Component;
