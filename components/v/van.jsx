import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qk-wokznh.css';
import '../../css/a/a5ka7xbbt.css';
import '../../css/v/vzyywyb7q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qk-wokznh"/><line x1="9" x2="15" y1="16.5" y2="16.5"/><circle class="a5ka7xbbt"/><circle class="vzyywyb7q"/><line x1="3" x2="18.5" y1="10.5" y2="10.5"/><line x1="8" x2="8" y1="5.5" y2="10.5"/><line x1="13.5" x2="13.5" y1="5.5" y2="10.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:van"} {...others} />);
}

export default Component;
