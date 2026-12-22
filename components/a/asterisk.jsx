import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/oy6ynab7y.css';
import '../../css/n/nrxxtacxj.css';
import '../../css/b/b21vr9tom.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="oy6ynab7y"/><path class="nrxxtacxj"/><path class="b21vr9tom"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:asterisk"} {...others} />);
}

export default Component;
