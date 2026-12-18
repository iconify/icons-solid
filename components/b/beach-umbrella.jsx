import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b33qobb3v.css';
import '../../css/b/b8sonbcow.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b33qobb3v"/><path class="b8sonbcow"/><line x1="13" x2="16.68" y1="10.5" y2="20.6"/><line x1="3" x2="21" y1="20.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:beach-umbrella"} {...others} />);
}

export default Component;
