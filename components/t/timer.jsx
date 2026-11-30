import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jrs_3pk7v.css';
import '../../css/z/zidltjbli.css';
import '../../css/c/ca28ydbcw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jrs_3pk7v"/><path class="zidltjbli"/><path class="ca28ydbcw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:timer"} {...others} />);
}

export default Component;
