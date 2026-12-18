import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yjztigbem.css';
import '../../css/n/n3vplac1k.css';
import '../../css/z/zgy1xcblf.css';
import '../../css/e/e-ppybbya.css';
import '../../css/k/kj-5wwb2d.css';
import '../../css/u/uxvvv5byw.css';
import '../../css/a/akss_4q9h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="yjztigbem"/><circle class="n3vplac1k"/><circle class="zgy1xcblf"/><circle class="e-ppybbya"/><circle class="kj-5wwb2d"/><circle class="uxvvv5byw"/><path class="akss_4q9h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:topology-star"} {...others} />);
}

export default Component;
