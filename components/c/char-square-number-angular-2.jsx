import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jg7354bsq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jg7354bsq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:char-square-number-angular-2"} {...others} />);
}

export default Component;
