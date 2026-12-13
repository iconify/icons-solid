import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fzdfaehss.css';
import '../../css/m/mum6gdnnl.css';
import '../../css/n/n0i4nuh2x.css';

const viewBox = {"width":506,"height":506,"left":8,"top":-11};
const content = `<path class="fzdfaehss"/><path class="mum6gdnnl"/><path class="n0i4nuh2x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:altumptic"} {...others} />);
}

export default Component;
