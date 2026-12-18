import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ifmfo8sqo.css';
import '../../css/h/hivyh0t-u.css';
import '../../css/f/ff5ht5bvc.css';
import '../../css/y/y8xriei7a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ifmfo8sqo"/><circle class="hivyh0t-u"/><circle class="ff5ht5bvc"/><path class="y8xriei7a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chat-smile"} {...others} />);
}

export default Component;
