import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/msz2l08rx.css';
import '../../css/p/pwqrb5btw.css';
import '../../css/o/o9rv5fbeb.css';
import '../../css/c/cg4ltzspv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="msz2l08rx"/><path class="pwqrb5btw"/><path class="o9rv5fbeb"/><path class="cg4ltzspv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bed-single"} {...others} />);
}

export default Component;
