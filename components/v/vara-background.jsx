import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.f9xq-bb1q {
  fill: var(--svg-color--000, #000);
  d: path("M17.277 9.64L12.8 3H9.638l7.639 11.33v4.325L6.724 3H3.563l12.133 18h4.741V3h-3.16z");
}

.ft5dv1b6b {
  fill: none;
}

.jaden4byo {
  fill: var(--svg-color--00ffc4, #00ffc4);
  d: path("M0 0h24v24H0z");
}

.t_ev7s-sv {
  d: path("M0 0h24v24H0z");
}
</style><g class="ft5dv1b6b"><g clip-path="url(#SVGGJ5CPOeH)"><path class="jaden4byo"/><path class="f9xq-bb1q"/></g><defs><clipPath id="SVGGJ5CPOeH"><path class="t_ev7s-sv"/></clipPath></defs></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"token-branded:vara-background"} {...others} />);
}

export default Component;
