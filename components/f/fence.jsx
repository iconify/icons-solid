import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/s/smbizwffz.css';
import '../../css/j/j58njnb1e.css';
import '../../css/u/uxrjhrbti.css';
import '../../css/t/tadqrqmul.css';
import '../../css/k/kiiv9pbuz.css';
import '../../css/f/fu2y_ebek.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="smbizwffz wm-shadow"/><path class="j58njnb1e wm-shadow"/><path class="uxrjhrbti"/><path class="tadqrqmul"/><path class="kiiv9pbuz"/><path class="fu2y_ebek"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:fence"} {...others} />);
}

export default Component;
