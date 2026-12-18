import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wvtfgg_tx.css';
import '../../css/p/pk2e6izbr.css';
import '../../css/a/a6ww7hu6w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wvtfgg_tx"/><path class="pk2e6izbr"/><path class="a6ww7hu6w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:download-3"} {...others} />);
}

export default Component;
