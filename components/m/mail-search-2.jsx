import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/f/fcay35dff.css';
import '../../css/x/xoltp0bnw.css';
import '../../css/e/edb_oob3e.css';
import '../../css/q/qfvkubzqf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="fcay35dff"/><path class="xoltp0bnw"/><path class="edb_oob3e"/><path class="qfvkubzqf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mail-search-2"} {...others} />);
}

export default Component;
