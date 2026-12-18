import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lnr803-jf.css';
import '../../css/o/owhquoecx.css';
import '../../css/u/um1d1qbjl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lnr803-jf"/><path class="owhquoecx"/><path class="um1d1qbjl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:folder-search"} {...others} />);
}

export default Component;
