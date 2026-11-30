import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kgj-2cc9w.css';
import '../../css/x/xi65toyuz.css';
import '../../css/p/pt-3kkb2k.css';
import '../../css/a/ae0h5kb0o.css';
import '../../css/j/j5p4kgbpd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kgj-2cc9w"/><path class="xi65toyuz"/><path class="kgj-2cc9w"/><path class="pt-3kkb2k"/><path class="ae0h5kb0o"/><path class="j5p4kgbpd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:receipt-japanese-yen-duotone"} {...others} />);
}

export default Component;
