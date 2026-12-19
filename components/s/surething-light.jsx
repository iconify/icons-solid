import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hmmq5cx4j.css';
import '../../css/w/wlm1-mbhb.css';
import '../../css/b/bok52nb5x.css';

const viewBox = {"width":762.47,"height":508.31};
const content = `<path class="hmmq5cx4j"/><path class="wlm1-mbhb"/><path class="bok52nb5x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:surething-light"} {...others} />);
}

export default Component;
