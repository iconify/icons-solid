import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u4iza-btn.css';
import '../../css/k/ka8o7eohp.css';
import '../../css/e/efyougp5y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u4iza-btn"/><rect class="ka8o7eohp"/><path class="efyougp5y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:printer-label"} {...others} />);
}

export default Component;
