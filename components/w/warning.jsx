import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/e/et9z8882d.css';
import '../../css/v/vpop23dbh.css';
import '../../css/n/nq9rllpyv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="et9z8882d"/><path class="vpop23dbh"/><path class="nq9rllpyv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:warning"} {...others} />);
}

export default Component;
