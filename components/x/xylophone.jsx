import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lxb5tcbvn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="4.5" x2="18.5" y1="8" y2="11"/><line x1="4.5" x2="18.5" y1="18" y2="15"/><line x1="4.5" x2="4.5" y1="6.5" y2="19.5"/><line x1="8" x2="8" y1="7.25" y2="18.75"/><line x1="11.5" x2="11.5" y1="8" y2="18"/><line x1="15" x2="15" y1="8.75" y2="17.25"/><line x1="18.5" x2="18.5" y1="9.5" y2="16.5"/><circle class="lxb5tcbvn"/><line x1="17.05" x2="10" y1="4.6" y2="2.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:xylophone"} {...others} />);
}

export default Component;
