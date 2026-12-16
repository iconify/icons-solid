import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/j/jjhnk_bby.css';
import '../../css/a/a5ndrz6as.css';
import '../../css/f/fv9n6sbnj.css';
import '../../css/t/tkn4bdbpb.css';
import '../../css/e/e5b83tbyp.css';
import '../../css/a/a0nplq5fe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="jjhnk_bby wm-shadow"/><path class="a5ndrz6as wm-shadow"/><path class="fv9n6sbnj"/><path class="tkn4bdbpb"/><path class="e5b83tbyp"/><path class="a0nplq5fe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:chart-candlestick"} {...others} />);
}

export default Component;
