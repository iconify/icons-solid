import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sd7n44oyp.css';
import '../../css/c/ckmyi-b5d.css';
import '../../css/c/c95aaob4f.css';
import '../../css/o/o412koblf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sd7n44oyp"/><path class="ckmyi-b5d"/><path class="c95aaob4f"/><path class="o412koblf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:document-lock"} {...others} />);
}

export default Component;
