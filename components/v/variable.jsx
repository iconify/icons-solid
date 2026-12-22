import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wi7rphcyb.css';
import '../../css/u/ugqs25lli.css';
import '../../css/f/fkzdxmgbp.css';
import '../../css/m/ml0r-s47s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="wi7rphcyb"/><path class="ugqs25lli"/><path class="fkzdxmgbp"/><path class="ml0r-s47s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:variable"} {...others} />);
}

export default Component;
