import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vh0d4dbzn.css';
import '../../css/j/j155lrb2r.css';
import '../../css/o/oli5jdb9q.css';
import '../../css/d/d_kmvsbnv.css';
import '../../css/b/bay5dw6ek.css';
import '../../css/a/ag9rpsb-d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vh0d4dbzn"/><path class="j155lrb2r"/><path class="oli5jdb9q"/><path class="d_kmvsbnv"/><path class="bay5dw6ek"/><path class="ag9rpsb-d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:shopping-cart-move"} {...others} />);
}

export default Component;
