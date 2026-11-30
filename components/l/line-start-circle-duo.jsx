import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k6eooaceg.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/objc66bfc.css';
import '../../css/a/atlg7hbhe.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="k6eooaceg secondary"/><g class="dt0cm9dhy primary"><path class="objc66bfc"/><path class="atlg7hbhe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:line-start-circle-duo"} {...others} />);
}

export default Component;
