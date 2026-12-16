import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uitvwjb5m.css';
import '../../css/z/zdb8tm4pi.css';
import '../../css/p/ppjxvky7w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="uitvwjb5m"/><path class="zdb8tm4pi"/><path class="ppjxvky7w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:opposition"} {...others} />);
}

export default Component;
